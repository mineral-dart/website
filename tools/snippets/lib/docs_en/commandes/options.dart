import 'package:mineral/api.dart';

void declareOptions(Client client) {
  // #region options
  client.commands.declare((command) {
    command
      ..setName('remind')
      ..setDescription('Set a reminder')
      ..addOption(
        Option.string(
          name: 'message',
          description: 'What to remind',
          required: true,
        ),
      )
      ..addOption(
        Option.integer(
          name: 'minutes',
          description: 'Delay in minutes',
          required: true,
        ),
      )
      ..addOption(
        Option.channel(
          name: 'channel',
          description: 'Where to post the reminder',
          channels: [ChannelType.guildText],
        ),
      )
      ..addOption(
        Option.boolean(name: 'private', description: 'Only visible to you'),
      )
      ..setHandle(remind);
  });
  // #endregion
}

// #region read
Future<void> remind(GuildCommandContext ctx, CommandOptions options) async {
  final message = options.require<String>('message');
  final minutes = options.require<int>('minutes');
  final channel = options.get<GuildTextChannel>('channel');
  final private = options.get<bool>('private') ?? false;

  final target = channel?.name ?? 'this channel';

  await ctx.interaction.reply(
    builder: MessageBuilder.text(
      'Reminder "$message" in $minutes min, in $target.',
    ),
    ephemeral: private,
  );
}
// #endregion

void declareChoices(Client client) {
  // #region choices
  client.commands.declare((command) {
    command
      ..setName('slowmode')
      ..setDescription('Set the slow mode of this channel')
      ..addOption(
        ChoiceOption.integer(
          name: 'delay',
          description: 'Delay between two messages',
          required: true,
          choices: [
            Choice('Off', 0),
            Choice('10 seconds', 10),
            Choice('1 minute', 60),
          ],
        ),
      )
      ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
        final delay = options.require<int>('delay');

        await ctx.interaction.reply(
          builder: MessageBuilder.text('Slow mode: $delay s.'),
        );
      });
  });
  // #endregion
}

void declareAttachment(Client client) {
  // #region attachment
  client.commands.declare((command) {
    command
      ..setName('avatar')
      ..setDescription('Send a new avatar')
      ..addOption(
        Option.attachment(
          name: 'file',
          description: 'The image to use',
          required: true,
          fileTypes: ['image'],
        ),
      )
      ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
        final file = options.require<Attachment>('file');

        await ctx.interaction.reply(
          builder: MessageBuilder.text('${file.filename} (${file.size} bytes)'),
          ephemeral: true,
        );
      });
  });
  // #endregion
}
