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
