import path from "path";
import { Construct } from "constructs";

import * as cdk from "aws-cdk-lib/core";
import * as dynamodb from "aws-cdk-lib/aws-dynamodb";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as apigw from "aws-cdk-lib/aws-apigateway";

import { NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";

export class CdkApiCrudStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB table (L2)
    const table = new dynamodb.Table(this, "ItemsTable", {
      partitionKey: { name: "id", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY, // for demo
    });

    // Helper to create NodeJs Lambdas (L2)
    const mkFn = (name: string, file: string) =>
      new NodejsFunction(this, name, {
        entry: path.join(__dirname, "..", "lambda", file),
        runtime: lambda.Runtime.NODEJS_20_X,
        timeout: cdk.Duration.seconds(10),
        environment: { TABLE_NAME: table.tableName },
        bundling: {
          target: "node20",
          minify: true,
        },
      });

    const createFn = mkFn("CreateItemFn", "create.ts");
    const getFn = mkFn("GetItemFn", "get.ts");
    const listFn = mkFn("ListItemsFn", "list.ts");
    const updateFn = mkFn("UpdateItemFn", "update.ts");
    const removeFn = mkFn("RemoveItemFn", "remove.ts");

    table.grantReadWriteData(createFn);
    table.grantReadData(getFn);
    table.grantReadData(listFn);
    table.grantReadWriteData(updateFn);
    table.grantReadWriteData(removeFn);

    // REST API (L2)
    const api = new apigw.RestApi(this, "ItemsApi", {
      restApiName: "Items Service",
      defaultCorsPreflightOptions: {
        allowOrigins: apigw.Cors.ALL_ORIGINS,
        allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      },
    });

    const items = api.root.addResource("items");
    const item = items.addResource("{id}");

    items.addMethod("POST", new apigw.LambdaIntegration(createFn)); // POST /items
    items.addMethod("GET", new apigw.LambdaIntegration(listFn)); // GET /items

    item.addMethod("GET", new apigw.LambdaIntegration(getFn)); // GET     /items/{id}
    item.addMethod("PUT", new apigw.LambdaIntegration(updateFn)); // PUT     /items/{id}
    item.addMethod("DELETE", new apigw.LambdaIntegration(removeFn)); // DELETE  /items/{id}

    new cdk.CfnOutput(this, "ApiUrl", { value: api.url ?? "" });
    new cdk.CfnOutput(this, "TableName", { value: table.tableName });
  }
}
