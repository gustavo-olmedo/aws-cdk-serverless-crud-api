import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, DeleteCommand } from "@aws-sdk/lib-dynamodb";

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const TABLE = process.env.TABLE_NAME!;

export const handler = async (event: any) => {
  try {
    const id = event.pathParameters?.id;
    if (!id) return bad("Missing id");
    await ddb.send(new DeleteCommand({ TableName: TABLE, Key: { id } }));
    return {
      statusCode: 204,
      headers: { "Content-Type": "application/json" },
      body: "",
    };
  } catch (err: any) {
    return fail(err);
  }
};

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
