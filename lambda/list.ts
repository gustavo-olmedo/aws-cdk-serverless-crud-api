import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, ScanCommand } from "@aws-sdk/lib-dynamodb";

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));
const TABLE = process.env.TABLE_NAME!;

export const handler = async (event: any) => {
  try {
    const limit = event.queryStringParameters?.limit
      ? Number(event.queryStringParameters.limit)
      : 25;
    const res = await ddb.send(
      new ScanCommand({ TableName: TABLE, Limit: limit })
    );
    return ok({
      items: res.Items ?? [],
      count: res.Count ?? 0,
      lastKey: res.LastEvaluatedKey,
    });
  } catch (err: any) {
    return fail(err);
  }
};

const ok = (data: any) => ({
  statusCode: 200,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});

const fail = (err: any) => ({
  statusCode: 500,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ error: err?.message ?? "Internal Error" }),
});
