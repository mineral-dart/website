import 'dart:io';

import 'package:mineral/api.dart';

Future<void> sendToChannel(Guild guild) async {
  // #region send
  final channel = await guild.channels.get<GuildTextChannel>(
    '1091121140090535958',
  );

  final message = await channel?.send(MessageBuilder.text('Hello!'));
  // #endregion
  print(message);
}

MessageBuilder textLayout() {
  // #region text
  final message = MessageBuilder()
    ..addText('# Release notes')
    ..addText('Version **2.0** of the bot is out.')
    ..addSeparator()
    ..addText('-# Posted by the team');
  // #endregion
  return message;
}

MessageBuilder containerLayout() {
  // #region container
  final card = MessageBuilder()
    ..addText('## Maintenance')
    ..addText('The bot restarts tonight at 10 PM.');

  final message = MessageBuilder()
    ..addContainer(builder: card, color: Color.amber_500);
  // #endregion
  return message;
}

MessageBuilder mediaLayout() {
  // #region media
  final message = MessageBuilder()
    ..addSection(
      builder: MessageBuilder.text('**Mineral**\nA Dart framework for Discord'),
      thumbnail: Thumbnail(
        MediaItem.fromNetwork('https://example.com/logo.png'),
      ),
    )
    ..addGallery([
      MediaItem.fromNetwork('https://example.com/screenshot-1.png'),
      MediaItem.fromNetwork('https://example.com/screenshot-2.png'),
    ])
    ..addFile(AttachedFile.fromFile(File('report.pdf'), 'report.pdf'));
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
  final answer = await received.reply(MessageBuilder.text('Looking into it…'));
  await answer.edit(MessageBuilder.text('Fixed.'));

  await received.reactions.add(PartialEmoji.fromUnicode('👍'));
  await received.forward(Snowflake.parse('1091121140090535958'));

  await received.pin();
  await received.delete();
  // #endregion
}

Future<void> readMessages(GuildTextChannel channel) async {
  // #region fetch
  final message = await channel.messages.get(
    Snowflake.parse('1091121140090535959'),
  );
  final recent = await channel.messages.fetch();
  final older = await channel.messages.fetch(limit: 100, before: message?.id);
  // #endregion
  print([message, recent.length, older.length]);
}

Future<void> listAttachments(GuildMessage received) async {
  // #region attachments
  for (final file in received.attachments) {
    print(
      '${file.filename} (${file.contentType}, ${file.size} bytes): '
      '${file.url}',
    );
    if (file.isSpoiler) {
      print('  marked as spoiler');
    }
  }
  // #endregion
}

Future<void> editAttachments(Message sent) async {
  // #region update_attachments
  final kept = sent.attachments.first;

  await sent.updateAttachments([
    AttachmentUpdate(kept.id, description: 'Dashboard screenshot'),
  ]);
  // #endregion
}

Future<void> listPins(GuildTextChannel channel) async {
  // #region pins
  DateTime? before;

  while (true) {
    final page = await channel.messages.fetchPins(before: before, limit: 25);

    for (final pin in page.items) {
      print('${pin.pinnedAt}: ${pin.message.content}');
    }

    if (!page.hasMore) {
      break;
    }
    before = page.items.last.pinnedAt;
  }
  // #endregion
}

Future<void> sendAnywhere(GuildMessage received) async {
  // #region message_channel
  final channel = await received.resolveChannel<MessageChannel>();
  await channel.send(MessageBuilder.text('Got it.'));
  // #endregion
}

MessageBuilder silentMention() {
  // #region mentions
  final message = MessageBuilder.text('Hello <@1091121140090535956>')
    ..allowedMentions = AllowedMentions.none();
  // #endregion
  return message;
}

Future<void> editComponents(GuildMessage sent) async {
  // #region rebuild
  final builder = MessageBuilder.fromComponents(sent.components)
    ..addText('-# Edited');
  await sent.edit(builder);
  // #endregion
}

Future<void> defaultMentions() async {
  // #region default_mentions
  final client = ClientBuilder()
      .setAllowedMentions(const AllowedMentions.none())
      .build();
  await client.init();
  // #endregion
}

Future<void> bulkDelete(GuildTextChannel channel) async {
  // #region bulk_delete
  final messages = await channel.messages.fetch(limit: 50);
  final tooOld = await channel.messages.bulkDelete(messages.keys);

  // These messages are over 14 days old.
  print(tooOld.length);
  // #endregion
}

Future<void> history(GuildTextChannel channel) async {
  // #region history
  await for (final message in channel.messages.history(limit: 500)) {
    print('${message.authorName} : ${message.content}');
  }
  // #endregion
}

Future<void> transcript(GuildTextChannel ticket, GuildTextChannel logs) async {
  // #region transcript
  final transcript = await ticket.messages.transcript(name: 'ticket.txt');

  await logs.send(
    MessageBuilder.text('The conversation is attached.')..addFile(transcript),
  );
  // #endregion
}

MessageBuilder collapsibleLayout() {
  // #region collapsible
  final message = MessageBuilder()
    ..addCollapsible([
      CollapsibleItem(
        label: 'Rules',
        builder: MessageBuilder.text('Be kind.'),
      ),
      CollapsibleItem(
        label: 'Channels',
        description: 'Where to post',
        isExpanded: true,
        builder: MessageBuilder.text('Announcements are in <#1091121140090535958>.'),
      ),
    ]);
  // #endregion
  return message;
}

MessageBuilder smallThumbnail() {
  // #region thumbnail_size
  final message = MessageBuilder()
    ..addSection(
      builder: MessageBuilder.text('**Mineral**'),
      thumbnail: Thumbnail(
        MediaItem.fromNetwork('https://example.com/logo.png'),
        size: ThumbnailSize.small,
      ),
    );
  // #endregion
  return message;
}

Future<MessageBuilder> downloadedFile() async {
  // #region download
  final file = await AttachedFile.fromNetwork(
    'https://example.com/report.pdf',
    'report.pdf',
    timeout: const Duration(seconds: 10),
    maxBytes: 5 * 1024 * 1024,
  );

  final message = MessageBuilder()
    ..addText('Here is the report.')
    ..addFile(file);
  // #endregion
  return message;
}
