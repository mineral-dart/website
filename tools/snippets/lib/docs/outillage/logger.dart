import 'package:mineral/api.dart';
import 'package:mineral/container.dart';
import 'package:mineral/events.dart';

import '../concepts/client.dart' show ConsoleLogger;

// #region mixin
final class Ready extends ReadyEvent with Logger {
  @override
  Future<void> handle(Bot bot) async {
    logger.info('${bot.username} est connecté');
  }
}
// #endregion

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
