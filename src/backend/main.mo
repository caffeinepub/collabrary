import Array "mo:core/Array";
import Runtime "mo:core/Runtime";

actor {
  type WaitlistEntry = {
    name : Text;
    email : Text;
    role : Text;
    createdAt : Int;
  };

  var entries : [WaitlistEntry] = [];

  public shared ({ caller }) func submitWaitlist(name : Text, email : Text, role : Text, createdAt : Int) : async () {
    let newEntry : WaitlistEntry = {
      name;
      email;
      role;
      createdAt;
    };

    // Simple duplicate check based on email
    let existing = entries.find(func(e) { e.email == email });
    if (existing != null) {
      Runtime.trap("Email already subscribed to waitlist");
    };

    entries := entries.concat([newEntry]);
  };

  public query ({ caller }) func getAllWaitlistEntries() : async [WaitlistEntry] {
    entries;
  };

  public query ({ caller }) func getWaitlistCount() : async Nat {
    entries.size();
  };
};
