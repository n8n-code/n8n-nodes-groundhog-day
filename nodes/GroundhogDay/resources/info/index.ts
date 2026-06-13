import type { INodeProperties } from 'n8n-workflow';

export const infoDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Info"
					]
				}
			},
			"options": [
				{
					"name": "Root",
					"value": "Root",
					"action": "Root",
					"description": "Returns a welcome message.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1"
						}
					}
				},
				{
					"name": "Spec",
					"value": "Spec",
					"action": "Get JSON schema",
					"description": "Gets the schema for the JSON API as a yaml file.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/spec"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/v1",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Info"
					],
					"operation": [
						"Root"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/spec",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Info"
					],
					"operation": [
						"Spec"
					]
				}
			}
		},
];
