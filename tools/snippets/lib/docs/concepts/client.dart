import 'dart:io';

import 'package:mineral/api.dart';
import 'package:mineral/contracts.dart';
import 'package:mineral_cache/providers/memory.dart';

Future<void> minimal() async {
  // #region minimal
  final client = ClientBuilder().build();

  await client.init();
  // #endregion
}

// #region custom_logger
final class ConsoleLogger implements LoggerContract {
  @override
  void trace(Object message) => stdout.writeln('[trace] $message');

  @override
  void info(String message) => stdout.writeln('[info] $message');

  @override
  void warn(String message) => stdout.writeln('[warn] $message');

  @override
  void error(String message) => stderr.writeln('[error] $message');

  @override
  void fatal(Exception message) => stderr.writeln('[fatal] $message');
}
// #endregion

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
