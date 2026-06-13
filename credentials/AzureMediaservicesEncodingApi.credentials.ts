import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureMediaservicesEncodingApi implements ICredentialType {
        name = 'N8nDevAzureMediaservicesEncodingApi';

        displayName = 'Azure Mediaservices Encoding API';

        icon: Icon = { light: 'file:../nodes/AzureMediaservicesEncoding/azure-mediaservices-encoding.png', dark: 'file:../nodes/AzureMediaservicesEncoding/azure-mediaservices-encoding.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Mediaservices Encoding API server',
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
