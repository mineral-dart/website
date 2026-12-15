import 'package:mineral/api.dart';

// #region greet_class
final class GreetCommand implements CommandDeclaration {
  Future<void> handle(ctx, CommandOptions options) async {
    final member = options.require<Member>('member');
    final tone = options.require<String>('tone');

    await ctx.interaction.reply(
      builder: MessageBuilder.text('$tone, ${member.username}!'),
    );
  }

  @override
  CommandDeclarationBuilder build() {
    return CommandDeclarationBuilder()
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
      ..setHandle(handle);
  }
}
// #endregion
