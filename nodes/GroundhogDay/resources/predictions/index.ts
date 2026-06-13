import type { INodeProperties } from 'n8n-workflow';

export const predictionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Predictions"
					]
				}
			},
			"options": [
				{
					"name": "Predictions",
					"value": "Predictions",
					"action": "Get predictions for a given year",
					"description": "Get all predictions for a given year.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/predictions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/v1/predictions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Predictions"
					],
					"operation": [
						"Predictions"
					]
				}
			}
		},
		{
			"displayName": "Year",
			"name": "year",
			"description": "A calendar year",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "year",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Predictions"
					],
					"operation": [
						"Predictions"
					]
				}
			}
		},
];
