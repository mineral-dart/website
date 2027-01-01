import 'dart:io';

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

Future<void> run() async {
  // #region run
  final client = ClientBuilder().build();
  await client.run();
  // #endregion
}

Future<void> reconnection() async {
  // #region reconnection
  final client = ClientBuilder()
      .setReconnection(maxAttempts: 20, maxDelay: const Duration(minutes: 2))
      .build();
  await client.run();
  // #endregion
}

Future<void> healthRoute() async {
  // #region health_route
  final client = ClientBuilder().build();

  final server = await HttpServer.bind(InternetAddress.anyIPv4, 8080);
  server.listen((request) {
    request.response
      ..statusCode = client.health.isReady ? 200 : 503
      ..close();
  });
  await client.run();
  // #endregion
}

void healthDetails(Client client) {
  // #region health_details
  final health = client.health;

  for (final MapEntry(:key, :value) in health.shards.entries) {
    client.logger.info('Shard $key: ${value.state.name}, ${value.latency}');
  }
  if (!health.isCacheAvailable) {
    client.logger.warn('The cache is down');
  }
  // #endregion
}
