import 'dart:io';

import 'package:mineral/contracts.dart';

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
