import React, { useState } from 'react';
import { Card, CardContent } from './components/ui/card';
import { Button } from './components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './components/ui/tabs';

export default function SkillSwapJuniorApp() {
  const [role, setRole] = useState('learner');
  const [selectedSkill, setSelectedSkill] = useState('');
  const [skills] = useState(['Drawing', 'Coding', 'Reading', 'Music', 'Games']);
  const [sessions, setSessions] = useState([]);

  const bookSession = () => {
    if (selectedSkill) {
      setSessions([...sessions, selectedSkill]);
      setSelectedSkill('');
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-center">SkillSwap Junior</h1>

      <Tabs value={role} onValueChange={setRole}>
        <TabsList className="flex justify-center space-x-4">
          <TabsTrigger value="learner">I Want to Learn</TabsTrigger>
          <TabsTrigger value="teacher">I Want to Teach</TabsTrigger>
        </TabsList>

        <TabsContent value="learner">
          <Card>
            <CardContent className="space-y-4 p-4">
              <h2 className="text-xl font-semibold">Pick a Skill to Learn</h2>
              <div className="grid grid-cols-2 gap-2">
                {skills.map((skill) => (
                  <Button
                    key={skill}
                    variant={selectedSkill === skill ? 'default' : 'outline'}
                    onClick={() => setSelectedSkill(skill)}
                  >
                    {skill}
                  </Button>
                ))}
              </div>
              <Button disabled={!selectedSkill} onClick={bookSession}>
                Book 15-Min Session
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="teacher">
          <Card>
            <CardContent className="space-y-4 p-4">
              <h2 className="text-xl font-semibold">Your Skills to Teach</h2>
              <div className="grid grid-cols-2 gap-2">
                {sessions.map((skill, index) => (
                  <div key={index} className="border p-2 rounded text-center">
                    {skill}
                  </div>
                ))}
              </div>
              {sessions.length === 0 && <p>You haven’t booked any sessions yet.</p>}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}