import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class GroundhogDayApi implements ICredentialType {
        name = 'N8nDevGroundhogDayApi';

        displayName = 'Groundhog Day API';

        icon: Icon = { light: 'file:../nodes/GroundhogDay/groundhog-day.png', dark: 'file:../nodes/GroundhogDay/groundhog-day.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://virtserver.swaggerhub.com/pcraig3/groundhog-day-api/1.2.1',
                        required: true,
                        placeholder: 'https://virtserver.swaggerhub.com/pcraig3/groundhog-day-api/1.2.1',
                        description: 'The base URL of your Groundhog Day API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
