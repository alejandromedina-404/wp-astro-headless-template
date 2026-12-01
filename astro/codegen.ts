import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: process.env.WP_INTERNAL_URL
    ? `${process.env.WP_INTERNAL_URL}/graphql`
    : 'http://localhost:8080/graphql',
  documents: ['src/**/*.astro', 'src/**/*.ts'],
  generates: {
    'src/gql/types.ts': {
      plugins: ['typescript', 'typescript-operations'],
    },
  },
};

export default config;