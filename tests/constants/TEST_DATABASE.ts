// Matches the test-database service in docker-compose.yml.
const TEST_DATABASE = {
  service: 'test-database',
  url: 'postgres://starter:starter@127.0.0.1:54321/starter_e2e'
}

export default TEST_DATABASE
