import 'dart:io';

import 'package:mineral/api.dart';
import 'package:mineral/services.dart' hide Logger;

void basic() {
  // #region placeholder
  final placeholder = Placeholder(
    identifier: 'bot',
    values: {'name': 'Mineral'},
  )..addEntry('version', '1.0.0');

  placeholder.apply('{{ bot.name }} {{bot.version}}'); // Mineral 1.0.0
  // #endregion
}

void merged(Client client) {
  // #region merge
  final placeholder = Placeholder(
    identifier: 'bot',
    values: {'name': 'Mineral'},
  )..merge(EnvPlaceholder(keys: {'GUILD_NAME'}));

  client.commands.define((command) {
    command
      ..using(File('commands/status.json'), placeholder: placeholder)
      ..setHandler('status', (
        GuildCommandContext ctx,
        CommandOptions options,
      ) async {
        await ctx.interaction.reply(builder: MessageBuilder.text('En ligne'));
      });
  });
  // #endregion
}
