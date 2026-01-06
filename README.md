# CDK API CRUD – Serverless REST API with AWS CDK (TypeScript)

This project demonstrates how to build and deploy a **fully serverless CRUD REST API** on AWS using **AWS CDK v2**, **TypeScript**, **API Gateway**, **Lambda**, and **DynamoDB**.

It is designed as a **portfolio project** to showcase:

- Infrastructure as Code (IaC) with AWS CDK
- Serverless architecture best practices
- Clean separation between infrastructure and application logic
- Real-world CRUD patterns using DynamoDB

---

## Architecture Overview

**Stack components:**

- **Amazon API Gateway (REST API)** – Exposes HTTP endpoints
- **AWS Lambda (Node.js 20)** – One function per CRUD operation
- **Amazon DynamoDB** – On‑demand, single-table design
- **AWS CDK (TypeScript)** – Infrastructure as code using L2 constructs

```
Client -> API Gateway -> Lambda -> DynamoDB
```

---

## Features

- Full CRUD API (`POST`, `GET`, `PUT`, `DELETE`)
- Fully serverless, no infrastructure to manage
- Pay‑per‑request DynamoDB billing
- CORS enabled
- Least‑privilege IAM permissions
- One‑command deploy & destroy
- AWS SDK v3 in Lambda functions

---

## 📁 Project Structure

```
.
├── bin/
│   └── cdk-api-crud.ts
├── lib/
│   └── cdk-api-crud-stack.ts
├── lambda/
│   ├── create.ts
│   ├── get.ts
│   ├── list.ts
│   ├── update.ts
│   └── remove.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## Deployment

### Prerequisites

- Node.js 18+ (Node.js 20 recommended)
- AWS CLI configured (`aws configure`)
- AWS CDK v2 installed
- **Docker (required)**

> **Why Docker is required**
>
> This project uses `NodejsFunction` from `aws-cdk-lib/aws-lambda-nodejs`.
> CDK uses Docker to bundle and transpile Lambda code during `cdk synth` and `cdk deploy`.
> Docker **must be installed and running**, otherwise CDK synthesis will fail.

Install CDK:

```bash
npm install -g aws-cdk
```

---

### Install dependencies

```bash
npm install
```

---

### Bootstrap CDK (once per account/region)

```bash
cdk bootstrap
```

---

### Deploy the stack

```bash
npm run deploy
```

After deployment, CDK will output:

- API Gateway base URL
- DynamoDB table name

---

## API Usage

Replace `<api-id>` with the value printed by CDK.

### Create item

```bash
curl -X POST https://<api-id>.execute-api.us-east-1.amazonaws.com/prod/items   -H "Content-Type: application/json"   -d '{"name":"alpha","description":"first"}'
```

### List items

```bash
curl https://<api-id>.execute-api.us-east-1.amazonaws.com/prod/items
```

### Get item by ID

```bash
curl https://<api-id>.execute-api.us-east-1.amazonaws.com/prod/items/<id>
```

### Update item

```bash
curl -X PUT https://<api-id>.execute-api.us-east-1.amazonaws.com/prod/items/<id>   -H "Content-Type: application/json"   -d '{"name":"alpha-2","description":"updated"}'
```

### Delete item

```bash
curl -X DELETE https://<api-id>.execute-api.us-east-1.amazonaws.com/prod/items/<id>
```

---

## Cleanup

```bash
npm run destroy
```

Deletes all stack resources (API Gateway, Lambdas, DynamoDB table).
CDK bootstrap resources are not removed.

---

## 🛠️ Useful Commands

```bash
npm run build
npm run watch
npm run test
cdk synth
cdk diff
cdk deploy
cdk destroy
```

---

## Design Notes

- DynamoDB `PAY_PER_REQUEST` billing
- `RemovalPolicy.DESTROY` for demo purposes
- One Lambda per operation
- Modern AWS SDK v3 usage

---

## Possible Improvements

- Authentication (Cognito / IAM)
- Pagination and filtering
- Custom domain
- CI/CD with GitHub Actions
- Observability (logs, tracing)

---

## License

MIT
