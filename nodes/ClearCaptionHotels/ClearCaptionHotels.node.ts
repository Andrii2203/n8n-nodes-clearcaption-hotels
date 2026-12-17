import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { actorFields } from './ActorFields';

// Google Hotels prices for your dates (runs on Apify, pay per hotel with a price).
// The synchronous Apify endpoint waits up to 5 minutes: keep Max Hotels moderate (hundreds) per execution.
const ACTOR_URL = '/acts/clearcaption~google-hotels-scraper/run-sync-get-dataset-items';
const lines = '={{ $value.split("\\n").map(s => s.trim()).filter(Boolean) }}';
const date = '={{ $value ? String($value).slice(0, 10) : undefined }}';
const req = { request: { method: 'POST' as const, url: ACTOR_URL, timeout: 300000 } };

export class ClearCaptionHotels implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ClearCaption Hotels',
		name: 'clearCaptionHotels',
		icon: { light: 'file:../../icons/clearcaption.svg', dark: 'file:../../icons/clearcaption.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{ $parameter["operation"] }}',
		description: 'Get Google Hotels prices for your dates, on every booking site',
		defaults: { name: 'ClearCaption Hotels' },
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [{ name: 'clearCaptionHotelsApi', required: true }],
		requestDefaults: {
			baseURL: 'https://api.apify.com/v2',
			headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
		},
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				default: 'search',
				options: [
					{ name: 'Search Hotels', value: 'search', action: 'Search hotels in a place', routing: req },
					{ name: 'Get Hotels by Name', value: 'names', action: 'Get prices of named hotels', routing: req },
					{ name: 'Get Hotels by Link or ID', value: 'links', action: 'Get prices of hotels by link or ID', routing: req },
				],
			},
			{
				displayName: 'Locations',
				name: 'locations',
				type: 'string',
				typeOptions: { rows: 2 },
				default: '',
				required: true,
				placeholder: 'Barcelona',
				description: 'Cities, areas or landmarks, one per line',
				displayOptions: { show: { operation: ['search'] } },
				routing: { send: { type: 'body', property: 'locations', value: lines } },
			},
			{
				displayName: 'Hotel Names',
				name: 'hotelNames',
				type: 'string',
				typeOptions: { rows: 3 },
				default: '',
				required: true,
				placeholder: 'Hotel Swing Krakow',
				description: 'Hotel names with the city, one per line',
				displayOptions: { show: { operation: ['names'] } },
				routing: { send: { type: 'body', property: 'hotelNames', value: lines } },
			},
			{
				displayName: 'Hotel Links or IDs',
				name: 'hotels',
				type: 'string',
				typeOptions: { rows: 3 },
				default: '',
				required: true,
				description: 'Google Hotels links, Google Maps links or hotel IDs, one per line',
				displayOptions: { show: { operation: ['links'] } },
				routing: { send: { type: 'body', property: 'hotels', value: lines } },
			},
			{
				displayName: 'Check-in (YYYY-MM-DD)',
				name: 'checkInDate',
				type: 'string',
				default: '',
				placeholder: '2027-02-05',
				description: 'Leave empty and set "Check-in in N Days" in Additional Fields for scheduled workflows',
				routing: { send: { type: 'body', property: 'checkInDate', value: date } },
			},
			{
				displayName: 'Nights',
				name: 'nights',
				type: 'number',
				typeOptions: { minValue: 1 },
				default: 1,
				routing: { send: { type: 'body', property: 'nights' } },
			},
			{
				displayName: 'Currency',
				name: 'currency',
				type: 'string',
				default: 'USD',
				description: 'Any currency Google supports, for example USD, EUR, GBP',
				routing: { send: { type: 'body', property: 'currency' } },
			},
			{
				displayName: 'Max Hotels per Location',
				name: 'maxHotelsPerLocation',
				type: 'number',
				default: 20,
				description: 'The node waits up to 5 minutes for the run; for thousands of hotels use the Apify node with an async run',
				displayOptions: { show: { operation: ['search'] } },
				routing: { send: { type: 'body', property: 'maxHotelsPerLocation' } },
			},
			{
				displayName: 'Prices From Every Booking Site',
				name: 'includeBookingPrices',
				type: 'boolean',
				default: false,
				description: 'Whether to add the price on each booking site, the address and the phone (a separate charge per hotel)',
				routing: { send: { type: 'body', property: 'includeBookingPrices' } },
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				options: actorFields,
			},
		],
	};
}
