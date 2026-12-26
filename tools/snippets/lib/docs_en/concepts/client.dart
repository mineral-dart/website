import 'package:mineral/api.dart';
import 'package:mineral_cache/providers/memory.dart';

import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/console_logger.dart';

Future<void> minimal() async {
  // #region minimal
  final client = ClientBuilder().build();
  await client.init();
  // #endregion
}

Future<void> configured() async {
  // #region builder
  final client = ClientBuilder()
      .setEncoder(WebsocketEncoder.etf)
      .setCache(MemoryProvider.new)
      .setLogger((_) => ConsoleLogger())
      .build();
  await client.init();
  // #endregion
}

Future<void> errorHooks() async {
  // #region errors
  final client = ClientBuilder().build();

  client.onCommandError = (failure) {
    client.logger.error('Command "${failure.commandName}": ${failure.error}');
  };
  client.onComponentError = (component, error, stackTrace) {
    client.logger.error('Component "${component.customId}": $error');
  };
  client.onEventError = (event, error, stackTrace) {
    client.logger.error('Event "${event.name}": $error');
  };
  client.onFatalError = (error) {
    client.logger.error('Bot offline: ${error.message}');
  };
  await client.init();
  // #endregion
}
