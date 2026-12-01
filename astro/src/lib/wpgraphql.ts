const endpoint = import.meta.env.WP_INTERNAL_URL
  ? `${import.meta.env.WP_INTERNAL_URL}/graphql`
  : 'http://localhost:8080/graphql';

export async function wpQuery<TData>(
  query: string,
  variables?: Record<string, unknown>
): Promise<TData> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`Error HTTP WPGraphQL: ${response.status}`);
  }

  const json = await response.json();

  if (json.errors) {
    console.error('Errores GraphQL:', json.errors);
    throw new Error('Falló la consulta GraphQL en WordPress');
  }

  return json.data as TData;
}