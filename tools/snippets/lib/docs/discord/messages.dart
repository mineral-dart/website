import 'dart:io';

import 'package:mineral/api.dart';

Future<void> sendToChannel(Guild guild) async {
  // #region send
  final channel = await guild.channels.get<GuildTextChannel>(
    '1091121140090535958',
  );

  final message = await channel?.send(MessageBuilder.text('Bonjour !'));
  // #endregion
  print(message);
}

MessageBuilder textLayout() {
  // #region text
  final message = MessageBuilder()
    ..addText('# Notes de version')
    ..addText('La version **2.0** du bot est disponible.')
    ..addSeparator()
    ..addText('-# Publié par l\'équipe');
  // #endregion
  return message;
}

MessageBuilder containerLayout() {
  // #region container
  final card = MessageBuilder()
    ..addText('## Maintenance')
    ..addText('Le bot redémarre ce soir à 22 h.');

  final message = MessageBuilder()
    ..addContainer(builder: card, color: Color.amber_500);
  // #endregion
  return message;
}

MessageBuilder mediaLayout() {
  // #region media
  final message = MessageBuilder()
    ..addSection(
      builder: MessageBuilder.text(
        '**Mineral**\nUn framework Dart pour Discord',
      ),
      thumbnail: Thumbnail(
        MediaItem.fromNetwork('https://example.com/logo.png'),
      ),
    )
    ..addGallery([
      MediaItem.fromNetwork('https://example.com/capture-1.png'),
      MediaItem.fromNetwork('https://example.com/capture-2.png'),
    ])
    ..addFile(AttachedFile.fromFile(File('rapport.pdf'), 'rapport.pdf'));
  // #endregion
  return message;
}

// #region receive
void listenMessages(Client client) {
  client.events.guild.messageCreate((message) async {
    if (message.authorIsBot) {
      return;
    }

    if (message.content == '!ping') {
      await message.reply(MessageBuilder.text('pong'));
    }
  });
}
// #endregion

Future<void> actions(GuildMessage received) async {
  // #region actions
  final answer = await received.reply(MessageBuilder.text('Je regarde…'));
  await answer.edit(MessageBuilder.text('C\'est corrigé.'));

  await received.reactions.add(PartialEmoji.fromUnicode('👍'));
  await received.forward(Snowflake.parse('1091121140090535958'));

  if (received is Message) {
    await received.pin();
    await received.delete();
  }
  // #endregion
}

Future<void> readMessages(GuildTextChannel channel) async {
  // #region fetch
  final message = await channel.messages.get(
    Snowflake.parse('1091121140090535959'),
  );
  final recent = await channel.messages.fetch();
  // #endregion
  print([message, recent.length]);
}
