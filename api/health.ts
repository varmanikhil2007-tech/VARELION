export function GET(): Response {
  return new Response(
    JSON.stringify({ status: 'ok', service: 'varelion-house' }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    }
  );
}
