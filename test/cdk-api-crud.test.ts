import * as cdk from "aws-cdk-lib";
import { Template, Match } from "aws-cdk-lib/assertions";
import { CdkApiCrudStack } from "../lib/cdk-api-crud-stack";

describe("CdkApiCrudStack", () => {
  let template: Template;

  beforeAll(() => {
    const app = new cdk.App();
    const stack = new CdkApiCrudStack(app, "TestStack");
    template = Template.fromStack(stack);
  });

  test("creates a DynamoDB table", () => {
    template.resourceCountIs("AWS::DynamoDB::Table", 1);

    template.hasResourceProperties("AWS::DynamoDB::Table", {
      BillingMode: "PAY_PER_REQUEST",
      KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
      AttributeDefinitions: [{ AttributeName: "id", AttributeType: "S" }],
    });
  });

  test("creates Lambda functions for CRUD operations", () => {
    template.resourceCountIs("AWS::Lambda::Function", 5);

    template.hasResourceProperties("AWS::Lambda::Function", {
      Runtime: "nodejs20.x",
      Timeout: 10,
      Environment: {
        Variables: {
          TABLE_NAME: Match.anyValue(),
        },
      },
    });
  });

  test("creates an API Gateway REST API", () => {
    template.resourceCountIs("AWS::ApiGateway::RestApi", 1);

    template.hasResourceProperties("AWS::ApiGateway::RestApi", {
      Name: "Items Service",
    });
  });

  test("creates API Gateway methods for CRUD routes", () => {
    // POST /items
    template.hasResourceProperties("AWS::ApiGateway::Method", {
      HttpMethod: "POST",
    });

    // GET /items
    template.hasResourceProperties("AWS::ApiGateway::Method", {
      HttpMethod: "GET",
    });

    // PUT /items/{id}
    template.hasResourceProperties("AWS::ApiGateway::Method", {
      HttpMethod: "PUT",
    });

    // DELETE /items/{id}
    template.hasResourceProperties("AWS::ApiGateway::Method", {
      HttpMethod: "DELETE",
    });
  });
});
