import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class PollVoteLogger extends GuildPollVoteAddEvent {
  @override
  Future<void> handle(PollAnswerVote answer, User user) async {
    print('${user.username} voted for answer ${answer.id}');
  }
}
