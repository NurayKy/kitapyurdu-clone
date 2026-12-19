import express, { type Request, type Response, type NextFunction } from 'express'
import cors from 'cors'

const app = express()
const port = Number(process.env.API_PORT || 3001)

app.use(cors())
app.use(express.json())

// Sağlık kontrolü
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      status: 'ok',
      service: 'kitapyurdu-clone-api',
      timestamp: new Date().toISOString()
    }
  })
})

// Bilinmeyen uçlar için tutarlı 404 yanıtı
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: `İstenen uç bulunamadı: ${req.method} ${req.originalUrl}`
    }
  })
})

// Genel hata yakalayıcı
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[API Error]', err.message)
  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Sunucu tarafında beklenmeyen bir hata oluştu.'
    }
  })
})

app.listen(port, () => {
  console.log(`Express katalog API çalışıyor: http://localhost:${port}/api`)
})
