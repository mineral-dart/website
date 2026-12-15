// Supporting stub for the poll and welcome providers (not shown in the docs).
import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class VoteNoButton extends GuildButtonClickEvent {
  @override
  String? get customId => 'poll_vote:no';

  @override
  Future<void> handle(GuildButtonContext ctx) async {}
}
