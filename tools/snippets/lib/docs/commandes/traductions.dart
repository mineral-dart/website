import 'dart:io';

import 'package:mineral/api.dart';

void inline(Client client) {
  // #region inline
  client.commands.declare((command) {
    command
      ..setName('greet', translation: Translation({
        'name': {Lang.fr: 'saluer', Lang.esES: 'saludar'},
      }))
      ..setDescription('Greet a member', translation: Translation({
        'description': {
          Lang.fr: 'Saluer un membre',
          Lang.esES: 'Saludar a un miembro',
        },
      }))
      ..setHandle(greet);
  });
  // #endregion
}

void fromFile(Client client) {
  // #region file
  final translation = Translation.file(
    file: File('i18n/commands.json'),
    key: 'greet',
  );

  client.commands.declare((command) {
    command
      ..setName('greet', translation: translation)
      ..setDescription('Greet a member', translation: translation)
      ..setHandle(greet);
  });
  // #endregion
}

Future<void> greet(GuildCommandContext ctx, CommandOptions options) async {
  await ctx.interaction.reply(builder: MessageBuilder.text('Hello!'));
}

// #region reply
Future<void> welcome(GuildCommandContext ctx, CommandOptions options) async {
  final text = ctx.locale == Lang.fr
      ? 'Bonjour ${ctx.member.username} !'
      : 'Hello ${ctx.member.username}!';

  await ctx.interaction.reply(builder: MessageBuilder.text(text));
}
// #endregion
