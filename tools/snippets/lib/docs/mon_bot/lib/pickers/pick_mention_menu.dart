import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class PickMentionMenu extends GuildMentionableSelectEvent {
  @override
  String? get customId => 'pick_mention';

  @override
  Future<void> handle(
    GuildSelectContext ctx,
    List<dynamic> mentionables,
  ) async {
    final users = mentionables.whereType<User>().length;
    final roles = mentionables.whereType<Role>().length;

    await ctx.interaction.reply(
      builder: MessageBuilder.text('$users utilisateur(s), $roles rôle(s).'),
      ephemeral: true,
    );
  }
}
