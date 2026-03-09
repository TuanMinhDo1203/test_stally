# ProcureAI Demo Web

Đây là bản prototype web tĩnh mô phỏng nền tảng mua hàng B2B theo kiến trúc multi-agent:

- Agent 1: Data Miner
- Agent 2: Negotiator
- Agent 3: Analyst

## Cách chạy

Chỉ cần mở file `index.html` bằng trình duyệt.

## Các màn hình chính

1. Tổng quan hệ thống
2. Tạo RFQ
3. Sourcing NCC
4. Đàm phán tự động qua email
5. Dashboard phân tích báo giá
6. Approve và sinh hợp đồng nguyên tắc

## Gợi ý phát triển bản production

- Backend: Next.js / NestJS / FastAPI
- Queue: Celery / BullMQ
- AI orchestration: LangGraph / CrewAI / OpenAI Agents SDK
- Email: Gmail API / Microsoft Graph
- OCR / PDF extraction: Unstructured / PyMuPDF / Azure Document Intelligence
- Database: PostgreSQL
- Search: pgvector / Elasticsearch
- Auth: Clerk / Auth0
