import 'package:mineral/api.dart';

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
