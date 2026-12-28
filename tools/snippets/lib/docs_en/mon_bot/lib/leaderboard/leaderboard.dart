import 'package:mineral/api.dart';

final class Leaderboard extends Paginator {
  static const _size = 10;

  final List<String> players;

  Leaderboard(this.players);

  @override
  String get name => 'leaderboard';

  @override
  PaginatedMessage load(PageRequest request) {
    final start = request.page * _size;
    final lines = players.skip(start).take(_size).join('\n');

    return PaginatedMessage(
      MessageBuilder.text('# Leaderboard\n$lines'),
      hasNext: players.length > start + _size,
    );
  }
}
