FROM dart:3.14.3 AS build
WORKDIR /app
COPY pubspec.* ./
RUN dart pub get
COPY . .
RUN dart pub get --offline
RUN dart compile exe bin/my_bot.dart -o bin/my_bot

# #region runtime
FROM scratch
COPY --from=build /runtime/ /
COPY --from=build /app/bin/my_bot /app/my_bot
WORKDIR /app
ENV DART_ENV=production
USER 10001:10001
CMD ["/app/my_bot"]
# #endregion
