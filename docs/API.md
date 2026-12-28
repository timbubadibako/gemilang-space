# Katalog Antarmuka Pemrograman Aplikasi (API Catalog)

Dokumen ini mendefinisikan rute endpoint internal yang disediakan oleh backend Next.js untuk kebutuhan otentikasi sesi dan sinkronisasi data.

---

## 1. Otentikasi Pengelola

### `POST /api/admin/auth`
Memvalidasi PIN otentikasi pengelola dan menerbitkan cookie sesi yang aman.

- **Request Header**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "pin": "2026"
  }
  ```
- **Response Success (200 OK)**:
  - Header: `Set-Cookie: gemilang_admin_session=...; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`
  - Body:
    ```json
    {
      "success": true,
      "message": "Autentikasi berhasil"
    }
    ```
- **Response Error (401 Unauthorized)**:
  ```json
  {
    "success": false,
    "message": "PIN otentikasi tidak valid"
  }
  ```

---

### `GET /api/admin/auth`
Memeriksa apakah peramban saat ini memiliki sesi pengelola yang aktif dan sah.

- **Response Authenticated (200 OK)**:
  ```json
  {
    "authenticated": true
  }
  ```
- **Response Unauthenticated (200 OK)**:
  ```json
  {
    "authenticated": false
  }
  ```

---

### `DELETE /api/admin/auth`
Menghapus cookie sesi pengelola (Logout).

- **Response Success (200 OK)**:
  - Header: `Set-Cookie: gemilang_admin_session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT`
  - Body:
    ```json
    {
      "success": true,
      "message": "Sesi telah diakhiri"
    }
    ```
