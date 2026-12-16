import { Card, CardFooter, CardHeader } from '@nextui-org/card';
import { title } from './common/primitives';
import { Image } from '@nextui-org/image';
import { Divider } from '@nextui-org/divider';

const Education = () => {
  return (
    <section id="education" className="flex flex-col gap-8 scroll-mt-24">
      <h2 className={title()}>Education</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Card
          shadow="none"
          className="p-2 border border-neutral-300 dark:border-none"
        >
          <CardHeader className="flex gap-4">
            <Image src="/images/iitbhulogo.png" alt="IIT (BHU) Varanasi logo" width={40} className="grayscale" />
            <div>
              <h3 className="font-semibold">
                Indian Institute of Technology (BHU) Varanasi
              </h3>
              <p className="text-sm">Bachelor of Technology, CGPA 8.17</p>
            </div>
          </CardHeader>
          <Divider />
          <CardFooter>November 2020 - June 2024</CardFooter>
        </Card>
        <Card
          shadow="none"
          className="p-2 border border-neutral-300 dark:border-none"
        >
          <CardHeader className="flex gap-4">
            <Image src="/images/mkvviv.jpg" alt="MKVVIV school logo" width={40} className="grayscale" />
            <div>
              <h3 className="font-semibold">MKVVIV</h3>
              <p className="text-sm">Completed Intermediate Education with 87%</p>
            </div>
          </CardHeader>

          <CardHeader className="flex gap-4">
            <Image src="/images/ryan.jpg" alt="Ryan International School logo" width={40} className="grayscale" />
            <div>
              <h3 className="font-semibold">Ryan International School</h3>
              <p className="text-sm">Completed Secondary Education with 90%</p>
            </div>
          </CardHeader>

          <Divider />
          <CardFooter>2008 - 2020</CardFooter>
        </Card>
      </div>
    </section>
  );
};

export default Education;
