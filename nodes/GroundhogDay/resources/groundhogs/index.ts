import type { INodeProperties } from 'n8n-workflow';

export const groundhogsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Groundhogs"
					]
				}
			},
			"options": [
				{
					"name": "Groundhogs",
					"value": "Groundhogs",
					"action": "Get all groundhogs",
					"description": "Returns all prognosticating animals with their known predictions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/groundhogs"
						}
					}
				},
				{
					"name": "Groundhog",
					"value": "Groundhog",
					"action": "Get a groundhog by slug",
					"description": "Returns a prognosticating animal and its known predictions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/v1/groundhogs/{{$parameter[\"slug\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/v1/groundhogs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groundhogs"
					],
					"operation": [
						"Groundhogs"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"description": "Filter groundhogs by country of origin (USA or Canada).",
			"default": "Canada or USA",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "country",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groundhogs"
					],
					"operation": [
						"Groundhogs"
					]
				}
			}
		},
		{
			"displayName": "Is Groundhog",
			"name": "isGroundhog",
			"description": "Filter groundhogs by type (actual, alive groundhogs, or other prognosticators)",
			"default": "1",
			"type": "options",
			"options": [
				{
					"name": "1",
					"value": "1"
				},
				{
					"name": "0",
					"value": "0"
				},
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "isGroundhog",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groundhogs"
					],
					"operation": [
						"Groundhogs"
					]
				}
			}
		},
		{
			"displayName": "GET /api/v1/groundhogs/{slug}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groundhogs"
					],
					"operation": [
						"Groundhog"
					]
				}
			}
		},
];
