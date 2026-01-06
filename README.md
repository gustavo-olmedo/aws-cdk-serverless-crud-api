# Welcome to your CDK TypeScript project

This is a test project for CDK development with TypeScript.

The `cdk.json` file tells the CDK Toolkit how to execute your app.

## Useful commands

- `npm run build` compile typescript to js
- `npm run watch` watch for changes and compile
- `npm run test` perform the jest unit tests
- `npx cdk deploy` deploy this stack to your default AWS account/region
- `npx cdk diff` compare deployed stack with current state
- `npx cdk synth` emits the synthesized CloudFormation template

```
curl -s -X POST  "$API_URL/items" -d '{"name":"alpha","description":"first"}' -H 'Content-Type: application/json'
curl -s "$API_URL/items"
curl -s "$API_URL/items/<id-from-create>"
curl -s -X PUT    "$API_URL/items/<id>" -d '{"name":"alpha-2","description":"updated"}' -H 'Content-Type: application/json'
curl -s -X DELETE "$API_URL/items/<id>"
```
