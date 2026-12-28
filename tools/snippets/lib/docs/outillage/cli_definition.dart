import 'dart:io';

import 'package:mineral/api.dart';

final class GreetCommand implements CommandDefinition {
  Future<void> handleGreet(
    GuildCommandContext ctx,
    CommandOptions options,
  ) async {
    // Your code here
  }
  @override
  CommandDefinitionBuilder build() {
    return CommandDefinitionBuilder()
      ..using(File('commands/greet.json'))
      ..setHandler('greet', handleGreet);
  }
}
