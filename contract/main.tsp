import "@typespec/http";

using TypeSpec.Http;

@service(#{ title: "Созвон" })
@route("/api")
namespace Calendar;

model EventType {
  @pattern("^[a-z0-9-]{1,40}$")
  id: string;
  @minLength(1)
  @maxLength(80)
  @pattern("\\S")
  title: string;
  @minLength(1)
  @maxLength(300)
  @pattern("\\S")
  description: string;
  @minValue(1)
  @maxValue(540)
  durationMinutes: int32;
}

@route("/event-types")
@get op listEventTypes(): EventType[];

model ErrorMessage {
  message: string;
}

alias BadRequest = BadRequestResponse & Body<ErrorMessage>;
alias Conflict = ConflictResponse & Body<ErrorMessage>;

@route("/event-types")
@post op createEventType(@body eventType: EventType): CreatedResponse & Body<EventType> | BadRequest | Conflict;
