import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs/mon_bot/lib/console_logger.dart';

Future<void> clientLogger() async {
  // #region client
  final client = ClientBuilder().build();

  client.onCommandError = (CommandFailure failure) {
    client.logger.error('/${failure.commandName} a échoué : ${failure.error}');
  };
  await client.init();
  // #endregion
}

Future<void> customLogger() async {
  // #region set_logger
  final client = ClientBuilder().setLogger((_) => ConsoleLogger()).build();
  await client.init();
  // #endregion
}
