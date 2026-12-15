// Supporting stub for the poll and welcome providers (not shown in the docs).
import 'package:mineral/api.dart';

final class PollCommand implements CommandDeclaration {
  @override
  CommandDeclarationBuilder build() => CommandDeclarationBuilder()
    ..setName('poll')
    ..setDescription('Lance un sondage');
}
