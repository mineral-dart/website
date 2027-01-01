import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/ping/ping_command.dart';

Future<void> main() async {
  // #region http
  final client = ClientBuilder()
      .receiveInteractionsOverHttp(port: 8080)
      .build();

  client.register(PingCommand.new);
  await client.run();
  // #endregion
}

Future<void> localOnly() async {
  // #region http_address
  final client = ClientBuilder()
      .receiveInteractionsOverHttp(port: 8080, address: 'localhost')
      .build();
  await client.run();
  // #endregion
}
