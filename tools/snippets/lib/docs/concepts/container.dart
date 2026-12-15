import 'package:mineral/api.dart';
import 'package:mineral/container.dart';

// #region service
final class Greeter {
  String greet(String name) => 'Bonjour $name !';
}
// #endregion

// #region bind
final class GreeterProvider extends Provider {
  GreeterProvider(Client client) {
    ioc.bind<Greeter>(Greeter.new);
  }
}
// #endregion

// #region resolve
final class HelloCommand implements CommandDeclaration {
  Future<void> handle(GuildCommandContext ctx, CommandOptions options) async {
    final greeter = ioc.resolve<Greeter>();

    await ctx.interaction.reply(
      builder: MessageBuilder.text(greeter.greet(ctx.member.username)),
    );
  }

  @override
  CommandDeclarationBuilder build() => CommandDeclarationBuilder()
    ..setName('hello')
    ..setDescription('Vous salue')
    ..setHandle(handle);
}
// #endregion

// #region disposable
final class ScoreStore implements Disposable {
  final Map<String, int> _scores = {};

  void add(String memberId) =>
      _scores.update(memberId, (score) => score + 1, ifAbsent: () => 1);

  @override
  Future<void> dispose() async {
    // Enregistrez les scores avant l'arrêt du bot.
    _scores.clear();
  }
}
// #endregion

// #region mixins
final class StatsCommand with Logger, State implements CommandDeclaration {
  Future<void> handle(GuildCommandContext ctx, CommandOptions options) async {
    logger.info('/stats demandé par ${ctx.member.username}');
    // state.read<...>() : voir la page États globaux.

    await ctx.interaction.reply(builder: MessageBuilder.text('…'));
  }

  @override
  CommandDeclarationBuilder build() => CommandDeclarationBuilder()
    ..setName('stats')
    ..setDescription('Affiche les statistiques')
    ..setHandle(handle);
}
// #endregion
