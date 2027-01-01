import 'package:mineral/api.dart';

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

List<Choice> inStock(AutocompleteContext ctx) => ['Épée', 'Bouclier']
    .where((item) => item.toLowerCase().startsWith(ctx.value.toLowerCase()))
    .map((item) => Choice(item, item))
    .toList();

List<Choice> inBag(AutocompleteContext ctx) => ['Potion', 'Épée']
    .where((item) => item.toLowerCase().startsWith(ctx.value.toLowerCase()))
    .map((item) => Choice(item, item))
    .toList();

void declareShop(Client client) {
  // #region sub_commands
  client.commands.declare((command) {
    command
      ..setName('shop')
      ..setDescription('Boutique')
      ..addSubCommand((sub) {
        sub
          ..setName('buy')
          ..setDescription('Acheter un article')
          ..addOption(Option.string(
            name: 'item',
            description: 'Article',
            required: true,
            autocomplete: true,
            onAutocomplete: inStock,
          ))
          ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
            await ctx.interaction.reply(
              builder: MessageBuilder.text(options.require<String>('item')),
            );
          });
      })
      ..addSubCommand((sub) {
        sub
          ..setName('sell')
          ..setDescription('Vendre un article')
          ..addOption(Option.string(
            name: 'item',
            description: 'Article',
            required: true,
            autocomplete: true,
            onAutocomplete: inBag,
          ))
          ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
            await ctx.interaction.reply(
              builder: MessageBuilder.text(options.require<String>('item')),
            );
          });
      });
  });
  // #endregion
}
