import 'package:mineral/api.dart';

void register(Client client) {
  // #region greet_functional
  client.commands.declare((command) {
    command
      ..setName('greet', translation: Translation({
        'name': {Lang.fr: 'saluer'},
      }))
      ..setDescription('Greet a member', translation: Translation({
        'description': {Lang.fr: 'Saluer un membre'},
      }))
      ..addOption(Option.user(
        name: 'member',
        description: 'Who to greet',
        required: true,
      ))
      ..addOption(ChoiceOption.string(
        name: 'tone',
        description: 'How to say it',
        required: true,
        choices: [
          Choice('Hello', 'Hello'),
          Choice('Hey', 'Hey'),
        ],
      ))
      ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
        final member = options.require<Member>('member');
        final tone = options.require<String>('tone');

        await ctx.interaction.reply(
          builder: MessageBuilder.text('$tone, ${member.username}!'),
        );
      });
  });
  // #endregion
}
