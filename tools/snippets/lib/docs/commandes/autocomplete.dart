import 'dart:async';

import 'package:mineral/api.dart';

// #region search
final class SearchCommand implements CommandDeclaration {
  static const _catalog = [
    'Apple',
    'Apricot',
    'Banana',
    'Blueberry',
    'Cherry',
    'Mango',
    'Orange',
    'Peach',
  ];

  FutureOr<List<Choice>> complete(AutocompleteContext ctx) {
    final query = ctx.value.toLowerCase();

    return _catalog
        .where((item) => item.toLowerCase().contains(query))
        .map((item) => Choice(item, item))
        .toList();
  }

  Future<void> handle(GuildCommandContext ctx, CommandOptions options) async {
    final fruit = options.require<String>('fruit');

    await ctx.interaction.reply(
      builder: MessageBuilder.text('You picked $fruit.'),
      ephemeral: true,
    );
  }

  @override
  CommandDeclarationBuilder build() {
    return CommandDeclarationBuilder()
      ..setName('search')
      ..setDescription('Search the fruit catalog')
      ..addOption(Option.string(
        name: 'fruit',
        description: 'Start typing to see suggestions',
        required: true,
        autocomplete: true,
        onAutocomplete: complete,
      ))
      ..setHandle(handle);
  }
}
// #endregion

// #region other_options
List<Choice> completeCity(AutocompleteContext ctx) {
  final country = ctx.options['country'] as String?;
  final cities = switch (country) {
    'fr' => ['Paris', 'Lyon', 'Marseille'],
    'it' => ['Rome', 'Milan', 'Naples'],
    _ => <String>[],
  };

  return cities
      .where((city) => city.toLowerCase().startsWith(ctx.value.toLowerCase()))
      .map((city) => Choice(city, city))
      .toList();
}
// #endregion

void declareTravel(Client client) {
  client.commands.declare((command) {
    command
      ..setName('travel')
      ..setDescription('Plan a trip')
      ..addOption(ChoiceOption.string(
        name: 'country',
        description: 'Country',
        required: true,
        choices: [Choice('France', 'fr'), Choice('Italy', 'it')],
      ))
      ..addOption(Option.string(
        name: 'city',
        description: 'City',
        required: true,
        autocomplete: true,
        onAutocomplete: completeCity,
      ))
      ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
        await ctx.interaction.reply(
          builder: MessageBuilder.text(options.require<String>('city')),
        );
      });
  });
}
