import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand } from "@aws-sdk/lib-dynamodb";

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const TABLE = process.env.TABLE_NAME!;

export const handler = async (event: any) => {
  try {
    const id = event.pathParameters?.id;
    if (!id) return bad("Missing id");

    const res = await ddb.send(
      new GetCommand({ TableName: TABLE, Key: { id } })
    );
    if (!res.Item) return notFound();

    return ok({ item: res.Item });
  } catch (err: any) {
    return fail(err);
  }
};

const ok = (data: any, statusCode = 200) => ({
  statusCode,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});

const notFound = () => ({
  statusCode: 404,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ error: "Not Found" }),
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
