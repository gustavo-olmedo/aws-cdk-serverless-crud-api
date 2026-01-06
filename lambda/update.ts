import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, UpdateCommand } from "@aws-sdk/lib-dynamodb";

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const TABLE = process.env.TABLE_NAME!;

export const handler = async (event: any) => {
  try {
    const id = event.pathParameters?.id;
    if (!id) return bad("Missing id");
    const body =
      typeof event.body === "string"
        ? JSON.parse(event.body)
        : event.body || {};

    // Simple example: upsert name & description
    const res = await ddb.send(
      new UpdateCommand({
        TableName: TABLE,
        Key: { id },
        UpdateExpression: "SET #nm = :n, #d = :d, updatedAt = :t",
        ExpressionAttributeNames: { "#nm": "name", "#d": "description" },
        ExpressionAttributeValues: {
          ":n": body.name,
          ":d": body.description,
          ":t": new Date().toISOString(),
        },
        ReturnValues: "ALL_NEW",
      })
    );

    return ok({ item: res.Attributes });
  } catch (err: any) {
    return fail(err);
  }
};

const ok = (data: any) => ({
  statusCode: 200,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});

const bad = (msg: string) => ({
  statusCode: 400,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ error: msg }),
});

const fail = (err: any) => ({
  statusCode: 500,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ error: err?.message ?? "Internal Error" }),
});

/*
Notes for what happens:

- Operation: Runs a DynamoDB UpdateItem.
- Effect: Sets/overwrites three attributes on the item with primary key id:
  - name ← body.name
  - description ← body.description
  - updatedAt ← current ISO timestamp
  - Aliases: #nm and #d are attribute name placeholders. You must use them when an attribute name is a reserved word (e.g., name) or contains special characters.
  - Return: Because ReturnValues is "ALL_NEW", res.Attributes will contain the entire item after the update (useful to send back to the client).
*/
