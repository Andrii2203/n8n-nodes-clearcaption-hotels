import type { IAuthenticateGeneric, ICredentialTestRequest, ICredentialType, Icon, INodeProperties } from 'n8n-workflow';

// Apify API token for the ClearCaption Hotels node. Free account: https://console.apify.com/sign-up
export class ClearCaptionHotelsApi implements ICredentialType {
	name = 'clearCaptionHotelsApi';

	displayName = 'ClearCaption Hotels (Apify API Token) API';

	icon: Icon = { light: 'file:../icons/clearcaption.svg', dark: 'file:../icons/clearcaption.dark.svg' };

	documentationUrl = 'https://docs.apify.com/platform/integrations/api#api-token';

	properties: INodeProperties[] = [
		{
			displayName: 'Apify API Token',
			name: 'token',
			type: 'string',
			typeOptions: { password: true },
			default: '',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: { headers: { Authorization: '=Bearer {{$credentials.token}}' } },
	};

	test: ICredentialTestRequest = {
		request: { baseURL: 'https://api.apify.com/v2', url: '/users/me' },
	};
}
