Markdown
# Modelo de Datos — PetPocket

## 📐 Base de Datos (PostgreSQL)

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    datawallet_id VARCHAR(255) UNIQUE NOT NULL,
    payment_account_id VARCHAR(255) UNIQUE,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL
);

CREATE TABLE pets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID REFERENCES users(id),
    name VARCHAR(100) NOT NULL,
    species VARCHAR(50) NOT NULL,
    breed VARCHAR(100),
    age INT
);
📄 Ejemplo JSON de Usuario
JSON
{
  "id": "u-98765432",
  "datawallet_id": "dw_usr_8832a9f12c",
  "payment_account_id": "pay_acc_990141a2",
  "full_name": "Carlos Mendoza",
  "email": "carlos.mendoza@example.com"
}

---

### 📁 Archivo completo: `docs/integration_plan.md`

```markdown
# Plan de Integración de Servicios

## 📡 Endpoints Esperados
* `POST /api/v1/auth/login` - Inicio de sesión.
* `POST /api/v1/datawallet/authorize` - Autorización de historial clínico.
* `POST /api/v1/fintech/checkout` - Pago de citas médicas.

## 📋 Checklist de Consentimiento Digital
- [ ] Consentimiento explícito para conectar `datawallet_id`.
- [ ] Validación mediante componente `FirmaElectronica`.