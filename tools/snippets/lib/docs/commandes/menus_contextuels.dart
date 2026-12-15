import 'package:mineral/api.dart';

// #region user
final class UserInfoCommand implements UserCommand {
  Future<void> handle(UserCommandContext ctx, CommandOptions options) async {
    final user = ctx.target;
    final joinedAt = ctx.targetMember?.joinedAt;

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        '${user.username}, member since ${joinedAt ?? 'unknown'}.',
      ),
      ephemeral: true,
    );
  }

  @override
  UserCommandBuilder build() {
    return UserCommandBuilder()
      ..setName('User info')
      ..setHandle(handle);
  }
}
// #endregion

// #region message
final class QuoteCommand implements MessageCommand {
  Future<void> handle(MessageCommandContext ctx, CommandOptions options) async {
    final message = ctx.target;

    await ctx.interaction.reply(
      builder: MessageBuilder.text('> ${message.content}'),
    );
  }

  @override
  MessageCommandBuilder build() {
    return MessageCommandBuilder()
      ..setName('Quote')
      ..setHandle(handle);
  }
}
// #endregion

Future<void> register() async {
  // #region register
  final client = ClientBuilder().build();

  client
    ..register(UserInfoCommand.new)
    ..register(QuoteCommand.new);
  await client.init();
  // #endregion
}
