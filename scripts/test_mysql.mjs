import mysql from 'mysql2/promise';

async function testConnection(host) {
  console.log(`Testing host: ${host}`);
  try {
    const connection = await mysql.createConnection({
      host: host,
      user: 'u240981709_aibusiness',
      password: 'Wh8RY!+Zw4',
      database: 'u240981709_aibusiness1',
      connectTimeout: 5000
    });
    console.log(`SUCCESS connected to ${host}!`);
    await connection.end();
    return true;
  } catch (err) {
    console.log(`Failed ${host}: ${err.message}`);
    return false;
  }
}

async function main() {
  const hosts = [
    'mysql.hostinger.com',
    'sql.hostinger.com',
    'localhost',
    '127.0.0.1'
  ];
  for (const h of hosts) {
    await testConnection(h);
  }
}

main();
