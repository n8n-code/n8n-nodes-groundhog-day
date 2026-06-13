import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { infoDescription } from './resources/info';
import { groundhogsDescription } from './resources/groundhogs';
import { predictionsDescription } from './resources/predictions';

export class GroundhogDay implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Groundhog Day',
                name: 'N8nDevGroundhogDay',
                icon: { light: 'file:./groundhog-day.png', dark: 'file:./groundhog-day.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API returns North America\'s prognosticating animals and yearly weather predictions.',
                defaults: { name: 'Groundhog Day' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevGroundhogDayApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Info",
					"value": "Info",
					"description": ""
				},
				{
					"name": "Groundhogs",
					"value": "Groundhogs",
					"description": ""
				},
				{
					"name": "Predictions",
					"value": "Predictions",
					"description": ""
				}
			],
			"default": ""
		},
		...infoDescription,
		...groundhogsDescription,
		...predictionsDescription
                ],
        };
}
