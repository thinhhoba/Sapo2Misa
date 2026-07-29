import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { SAMPLE_SAPO_ORDERS, DEFAULT_MAPPING_CONFIG } from './src/data/sampleData';

function heuristicColumnMapping(headers: string[]): Record<string, string> {
  const norm = (str: string) => str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  const normalizedHeaders = headers.map(h => ({ raw: h, clean: norm(h) }));

  const findHeader = (keywords: string[]): string => {
    for (const kw of keywords) {
      const match = normalizedHeaders.find(h => h.clean.includes(kw));
      if (match) return match.raw;
    }
    return '';
  };

  return {
    orderCode: findHeader(['ma don hang', 'ma don', 'ma chung tu', 'order code', 'so chung tu', 'chung tu']),
    createdDate: findHeader(['ngay tao', 'ngay ban', 'created date', 'ngay ct', 'ngay hach toan', 'ngay']),
    customerName: findHeader(['ten khach hang', 'ten khach', 'khach hang', 'ten kh', 'customer name', 'ten doi tuong', 'doi tuong']),
    customerPhone: findHeader(['so dien thoai', 'sdt', 'phone', 'dien thoai', 'mobile']),
    taxCode: findHeader(['ma so thue', 'mst', 'tax code', 'vat code']),
    sku: findHeader(['sku', 'ma san pham', 'ma hang', 'ma sp', 'item sku', 'product sku']),
    productName: findHeader(['ten san pham', 'ten hang', 'ten sp', 'dien giai', 'product name', 'item name']),
    quantity: findHeader(['so luong', 'sl', 'quantity', 'qty']),
    unitPrice: findHeader(['don gia', 'gia ban', 'unit price', 'price']),
    taxRate: findHeader(['thue suat', 'thue', 'vat', 'tax rate']),
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Health check API
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', app: 'Sapo2Misa Converter', timestamp: new Date().toISOString() });
  });

  // Sample data endpoint
  app.get('/api/sapo-sample', (req, res) => {
    res.json({
      success: true,
      orders: SAMPLE_SAPO_ORDERS,
      defaultConfig: DEFAULT_MAPPING_CONFIG,
    });
  });

  // Gemini AI Smart Column Auto-Mapping & Anomaly Detection
  app.post('/api/ai-mapping', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    const { sampleHeaders = [], sampleRows = [] } = req.body;

    const fallbackMap = heuristicColumnMapping(sampleHeaders);

    if (!apiKey) {
      return res.json({
        success: true,
        result: {
          mappings: fallbackMap,
          confidence: 90,
          recommendations: 'Đã nhận diện các cột tự động theo bộ quy tắc Sapo-MISA tiếng Việt (Phương án dự phòng do chưa có GEMINI_API_KEY).',
          isFallback: true,
        },
      });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
      const prompt = `Bạn là chuyên gia chuyển đổi dữ liệu kế toán giữa phần mềm bán hàng Sapo và phần mềm kế toán MISA AMIS / MISA SME tại Việt Nam.
Dưới đây là các cột dữ liệu (headers) và một số dòng mẫu từ tệp Excel nhập từ người dùng:

Cột dữ liệu: ${JSON.stringify(sampleHeaders)}
Dòng mẫu: ${JSON.stringify(sampleRows?.slice(0, 3) || [])}

Hãy phân tích và ánh xạ các cột này vào trường chuẩn của MISA:
1. orderCode (Mã đơn hàng / Mã chứng từ)
2. createdDate (Ngày tạo đơn)
3. customerName (Tên khách hàng)
4. customerPhone (Số điện thoại)
5. taxCode (Mã số thuế)
6. sku (Mã sản phẩm / SKU)
7. productName (Tên sản phẩm)
8. quantity (Số lượng)
9. unitPrice (Đơn giá)
10. taxRate (Thuế suất GTGT)

Trả về định dạng JSON thuần túy (không dùng markdown block, chỉ là JSON object) với cấu trúc:
{
  "mappings": {
    "orderCode": "tên_cột_khớp",
    "createdDate": "tên_cột_khớp",
    "customerName": "tên_cột_khớp",
    "customerPhone": "tên_cột_khớp",
    "taxCode": "tên_cột_khớp",
    "sku": "tên_cột_khớp",
    "productName": "tên_cột_khớp",
    "quantity": "tên_cột_khớp",
    "unitPrice": "tên_cột_khớp",
    "taxRate": "tên_cột_khớp"
  },
  "confidence": 95,
  "recommendations": "Lưu ý ngắn gọn về dữ liệu"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
      });

      const text = response.text || '';
      // Clean possible markdown backticks
      const cleaned = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleaned);

      return res.json({ success: true, result: parsed });
    } catch (err: any) {
      console.warn('Gemini AI mapping notice (using smart heuristic fallback):', err.message);
      return res.json({
        success: true,
        result: {
          mappings: fallbackMap,
          confidence: 90,
          recommendations: 'Đã nhận diện các cột tự động theo bộ quy tắc thuật toán Sapo-MISA chuẩn tiếng Việt.',
          isFallback: true,
        },
      });
    }
  });

  // Vite middleware in dev mode
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
