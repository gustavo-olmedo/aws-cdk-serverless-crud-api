#!/usr/bin/env node
import * as cdk from "aws-cdk-lib/core";
import { CdkApiCrudStack } from "../lib/cdk-api-crud-stack";

const app = new cdk.App();
new CdkApiCrudStack(app, "CdkApiCrudStack", {
  /* Specialize this stack for the AWS Account and Region based on env */
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
});
