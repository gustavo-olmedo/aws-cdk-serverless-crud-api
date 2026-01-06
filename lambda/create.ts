import { randomUUID } from "node:crypto";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const TABLE = process.env.TABLE_NAME!;

export const handler = async (event: any) => {
  try {
    const body =
      typeof event.body === "string"
        ? JSON.parse(event.body)
        : event.body || {};

    const id = body.id ?? randomUUID();
    const item = { id, ...body, idempotencyKey: id };

    await ddb.send(new PutCommand({ TableName: TABLE, Item: item }));

    return ok({ item });
  } catch (err: any) {
    return fail(err);
  }
};

const ok = (data: any, statusCode = 201) => ({
  statusCode,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});

const fail = (err: any) => ({
  statusCode: 400,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ error: err?.message ?? "Bad Request" }),
});
