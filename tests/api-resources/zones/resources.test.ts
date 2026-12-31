// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import KeycardAPI from '@keycardai/api';

const client = new KeycardAPI({
  apiKey: 'My API Key',
  clientID: 'My Client ID',
  clientSecret: 'My Client Secret',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource resources', () => {
  // Mock server tests are disabled
  test.skip('create: only required params', async () => {
    const responsePromise = client.zones.resources.create('zoneId', { identifier: 'x', name: 'x' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('create: required and optional params', async () => {
    const response = await client.zones.resources.create('zoneId', {
      identifier: 'x',
      name: 'x',
      application_id: 'application_id',
      application_type: 'native',
      credential_lifetime_seconds: 60,
      credential_placement: {
        in: 'header',
        name: 'name',
        type: 'keycard-api-key',
        scheme_parameter: 'scheme_parameter',
      },
      credential_provider_id: 'credential_provider_id',
      description: 'description',
      jwt_typ: 'at+jwt',
      metadata: { docs_url: 'https://example.com', icon_url: 'https://example.com' },
      prefix: true,
      scopes: ['x'],
    });
  });

  // Mock server tests are disabled
  test.skip('retrieve: only required params', async () => {
    const responsePromise = client.zones.resources.retrieve('id', { zoneId: 'zoneId' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('retrieve: required and optional params', async () => {
    const response = await client.zones.resources.retrieve('id', {
      zoneId: 'zoneId',
      'expand[]': 'credential_provider',
    });
  });

  // Mock server tests are disabled
  test.skip('update: only required params', async () => {
    const responsePromise = client.zones.resources.update('id', { zoneId: 'zoneId' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('update: required and optional params', async () => {
    const response = await client.zones.resources.update('id', {
      zoneId: 'zoneId',
      application_id: 'application_id',
      application_type: 'native',
      credential_lifetime_seconds: 60,
      credential_placement: {
        in: 'header',
        name: 'name',
        type: 'keycard-api-key',
        scheme_parameter: 'scheme_parameter',
      },
      credential_provider_id: 'credential_provider_id',
      description: 'description',
      identifier: 'x',
      jwt_typ: 'at+jwt',
      metadata: { docs_url: 'https://example.com', icon_url: 'https://example.com' },
      name: 'x',
      prefix: true,
      scopes: ['x'],
    });
  });

  // Mock server tests are disabled
  test.skip('list', async () => {
    const responsePromise = client.zones.resources.list('zoneId');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.zones.resources.list(
        'zoneId',
        {
          after: 'x',
          before: 'x',
          credentialProviderId: 'credentialProviderId',
          'expand[]': 'total_count',
          'filter[dependency_of_application_id][ne]': 'string',
          'filter[id]': 'string',
          'filter[identifier]': 'string',
          'filter[owner_type]': 'platform',
          'filter[slug]': 'string',
          'filter[traits]': 'string',
          identifier: 'identifier',
          limit: 1,
          'query[]': 'x',
          'query[identifier]': 'x',
          'query[name]': 'x',
          slug: 'slug',
          sort: '-identifier,\t\r\r \tidentifier,\n\t\ncreated_at',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(KeycardAPI.NotFoundError);
  });

  // Mock server tests are disabled
  test.skip('delete: only required params', async () => {
    const responsePromise = client.zones.resources.delete('id', { zoneId: 'zoneId' });
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Mock server tests are disabled
  test.skip('delete: required and optional params', async () => {
    const response = await client.zones.resources.delete('id', { zoneId: 'zoneId' });
  });
});
